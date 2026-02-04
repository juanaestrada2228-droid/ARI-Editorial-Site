import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { X, FileCheck, Shield, TrendingUp, Heart, Car, Home, Users, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

import autoImg from "@assets/Untitled_design_(34)_1768446089561.png";
import homeImg from "@assets/Untitled_design_(38)_1769036548285.png";
import familyImg from "@assets/Untitled_design_(37)_1769036487320.png";

import pexels_borta_2790256_30832649 from "@assets/pexels-borta-2790256-30832649.jpg";
import pexels_binyaminmellish_186077 from "@assets/pexels-binyaminmellish-186077.jpg";
import pexels_artbovich_6077368 from "@assets/pexels-artbovich-6077368.jpg";

import { Lock } from "lucide-react";

function AppointmentModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    opt_out: false
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch("https://script.google.com/macros/s/AKfycbx8-khsUqHfoO5McY1U05H3D-lIBvE7RsdIFNuf1Ba7UGF634MbtHZvKC2kBEbJzYxu/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          marketing_consent: formData.opt_out ? true : false
        }),
      });

      window.open("https://calendar.app.google/22sg9MK8UexEBpfL9", "_blank");
      onClose();
      setFormData({ first_name: "", last_name: "", email: "", opt_out: false });
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden z-10"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors z-20"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
        
        <div className="bg-[#0F2A5C] py-4 px-8">
          <h3 className="text-lg font-bold text-white uppercase tracking-wide text-center">
            {isEn ? "Make an Appointment" : "Hacer una Cita"}
          </h3>
        </div>
        <div className="h-1 bg-[#C82333]/60" />
        
        <div className="p-8 flex flex-col justify-center items-center text-center">
          <p className="text-sm text-gray-600 mb-6 max-w-xs">
            {isEn 
              ? <><span className="font-bold">Pricing questions? Doubts you may have?</span> Feel free to ask! Let's find <span className="text-[#C82333] font-semibold">the best choice</span> to keep you <span className="text-[#C82333] font-semibold">safe and secure</span>.</>
              : <><span className="font-bold">¿Preguntas sobre precios? ¿Dudas que pueda tener?</span> ¡No dude en preguntar! Encontremos <span className="text-[#C82333] font-semibold">la mejor opción</span> para mantenerlo <span className="text-[#C82333] font-semibold">seguro y protegido</span>.</>}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 w-full">
            <div className="grid grid-cols-2 gap-4">
              <Input
                required
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                placeholder={isEn ? "First Name *" : "Nombre *"}
                className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-xl"
              />
              <Input
                required
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                placeholder={isEn ? "Last Name *" : "Apellido *"}
                className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-xl"
              />
            </div>

            <Input
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder={isEn ? "Email Address *" : "Correo Electrónico *"}
              className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-xl"
            />

            <div className="flex items-start gap-3 py-2 text-left">
              <Checkbox
                id="modal-opt-out"
                checked={formData.opt_out}
                onCheckedChange={(checked) => setFormData({ ...formData, opt_out: !!checked })}
                className="mt-1 border-gray-300 data-[state=checked]:bg-[#C82333] data-[state=checked]:border-[#C82333]"
              />
              <label htmlFor="modal-opt-out" className="text-xs text-gray-500 leading-relaxed cursor-pointer">
                {isEn 
                  ? "I don't want to receive emails about ARI Insurance and related blogs updates, marketing best practices, and promotions from ARI Insurance. By not checking the box, I agree to be opted in by default."
                  : "No quiero recibir correos sobre ARI Insurance, actualizaciones de blogs, mejores prácticas de marketing y promociones de ARI Insurance. Al no marcar la casilla, acepto estar incluido por defecto."}
              </label>
            </div>

            <Button
              disabled={isSubmitting}
              type="submit"
              className="w-full h-14 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg transition-all hover:scale-[1.02]"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {isEn ? "Sending..." : "Enviando..."}
                </span>
              ) : (
                isEn ? "Schedule Call" : "Programar Llamada"
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 pt-2">
              <Lock className="w-4 h-4 text-[#1D428A]" />
              <span className="text-sm text-gray-500">
                {isEn ? "Your information is secure." : "Tu información está segura."}
              </span>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default function Services() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const lifeInsuranceCards = [
    {
      id: "term",
      icon: <FileCheck className="w-8 h-8" />,
      titleEn: "Term Life",
      titleEs: "Vida Temporal",
      benefitsEn: ["Ideal for income replacement", "Flexible term lengths", "Affordable premiums"],
      benefitsEs: ["Ideal para reemplazo de ingresos", "Plazos flexibles", "Primas accesibles"],
      bgColor: "bg-[#E8F4FC]",
      iconColor: "text-[#1D428A]",
      buttonColor: "bg-[#1D428A]"
    },
    {
      id: "whole",
      icon: <Shield className="w-8 h-8" />,
      titleEn: "Whole Life",
      titleEs: "Vida Entera",
      benefitsEn: ["Coverage that never expires", "Fixed premium rates", "Builds guaranteed cash value"],
      benefitsEs: ["Cobertura que nunca expira", "Primas fijas", "Acumula valor en efectivo garantizado"],
      bgColor: "bg-[#F0E8FC]",
      iconColor: "text-[#6B21A8]",
      buttonColor: "bg-[#6B21A8]"
    },
    {
      id: "iul",
      icon: <TrendingUp className="w-8 h-8" />,
      titleEn: "Indexed Universal Life",
      titleEs: "Vida Universal Indexada",
      benefitsEn: ["Flexible coverage", "Cash value linked to market", "Adjustable premiums"],
      benefitsEs: ["Cobertura flexible", "Valor vinculado al mercado", "Primas ajustables"],
      bgColor: "bg-[#FDE8EC]",
      iconColor: "text-[#C82333]",
      buttonColor: "bg-[#C82333]"
    },
    {
      id: "final",
      icon: <Heart className="w-8 h-8" />,
      titleEn: "Final Expense",
      titleEs: "Gastos Finales",
      benefitsEn: ["Cover burial & medical bills", "Guaranteed acceptance", "No medical exam required"],
      benefitsEs: ["Cubre gastos funerarios", "Aceptación garantizada", "Sin examen médico"],
      bgColor: "bg-[#FEF3E8]",
      iconColor: "text-[#EA580C]",
      buttonColor: "bg-[#EA580C]"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#1D428A]/80" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 data-testid="text-services-title" className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              {isEn ? "Insurance Services:" : "Servicios de Seguros:"}<br />
              <span className="text-white/90">{isEn ? "Life, Auto, Home, Renters." : "Vida, Auto, Hogar, Inquilinos."}</span>
            </h1>
            <p className="text-2xl text-white/80 mb-8">
              {isEn ? "Protection Made Simple." : "Protección Simplificada."}
            </p>
            <Button
              onClick={openModal}
              data-testid="button-hero-appointment"
              className="h-14 px-8 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg transition-transform hover:scale-105"
            >
              {isEn ? "Make an Appointment" : "Hacer una Cita"}
            </Button>
          </motion.div>
        </div>
      </section>
      {/* Life Insurance Section */}
      <section id="life" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="text-life-title"
            className="text-[35px] font-bold text-[#1D428A] text-center mb-16"
          >
            {isEn ? "Protection for Every Stage of Life" : "Protección para Cada Etapa de la Vida"}
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifeInsuranceCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                data-testid={`card-life-${card.id}`}
                className={`${card.bgColor} rounded-[3rem] p-8 flex flex-col h-full`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-white/80 flex items-center justify-center mb-6 ${card.iconColor}`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1D428A] mb-4">
                  {isEn ? card.titleEn : card.titleEs}
                </h3>
                <ul className="space-y-2 mb-6 flex-1">
                  {(isEn ? card.benefitsEn : card.benefitsEs).map((benefit, i) => (
                    <li key={i} className="text-gray-600 text-sm">{benefit}</li>
                  ))}
                </ul>
                <Button
                  onClick={openModal}
                  data-testid={`button-life-${card.id}`}
                  className={`w-full h-12 ${card.buttonColor} hover:opacity-90 text-white font-semibold rounded-xl text-sm`}
                >
                  {isEn ? "Make an Appointment" : "Hacer una Cita"}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Decision Support CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-lg text-gray-600 mb-6">
              {isEn ? "Not sure which plan is right for you?" : "¿No está seguro cuál plan es el adecuado para usted?"}
            </p>
            <Button
              onClick={openModal}
              data-testid="button-decision-support"
              className="h-14 px-10 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg transition-transform duration-300 hover:scale-105"
            >
              {isEn ? "See Which One Suits You Best" : "Vea Cuál Le Conviene Más"}
            </Button>
          </motion.div>
        </div>
      </section>
      {/* Auto Insurance Section */}
      <section id="auto" className="py-20 scroll-mt-32 bg-[#e8f4fc]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 data-testid="text-auto-title" className="text-[35px] font-bold text-[#1D428A] leading-tight mb-6">
                {isEn ? "Coverage That Keeps You Moving" : "Cobertura Que Te Mantiene en Movimiento"}
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Car className="w-6 h-6 text-[#C82333] mt-1 shrink-0" />
                  <span className="text-gray-700">{isEn ? "Liability, comprehensive & collision coverage" : "Responsabilidad, cobertura integral y colisión"}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Car className="w-6 h-6 text-[#C82333] mt-1 shrink-0" />
                  <span className="text-gray-700">{isEn ? "Competitive rates from multiple carriers" : "Tarifas competitivas de múltiples aseguradoras"}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Car className="w-6 h-6 text-[#C82333] mt-1 shrink-0" />
                  <span className="text-gray-700">{isEn ? "Multi-vehicle discount options" : "Opciones de descuento para múltiples vehículos"}</span>
                </li>
              </ul>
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
              className="p-10 lg:p-16 flex items-center justify-center bg-white rounded-[3rem] shadow-xl overflow-hidden"
            >
              <img src={pexels_borta_2790256_30832649} alt="Auto Insurance" className="w-full h-[300px] object-cover rounded-[2rem]" />
            </motion.div>
          </div>
        </div>
      </section>
      {/* Home Insurance Section */}
      <section id="home" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="text-home-title"
            className="text-[35px] font-bold text-[#1D428A] text-center mb-16"
          >
            {isEn ? "Protecting What You've Worked Hard to Build" : "Protegiendo Lo Que Has Trabajado Duro Para Construir"}
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 lg:p-16 flex items-center justify-center bg-white rounded-[3rem] shadow-xl overflow-hidden order-2 lg:order-1"
            >
              <img src={pexels_binyaminmellish_186077} alt="Home Insurance" className="w-full h-[300px] object-cover rounded-[2rem]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Home className="w-6 h-6 text-[#1D428A] mt-1 shrink-0" />
                  <span className="text-gray-700">{isEn ? "Protection against storms, fire & theft" : "Protección contra tormentas, fuego y robo"}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Home className="w-6 h-6 text-[#1D428A] mt-1 shrink-0" />
                  <span className="text-gray-700">{isEn ? "Personal property coverage" : "Cobertura de propiedad personal"}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Home className="w-6 h-6 text-[#1D428A] mt-1 shrink-0" />
                  <span className="text-gray-700">{isEn ? "Liability protection for your family" : "Protección de responsabilidad para su familia"}</span>
                </li>
              </ul>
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
      {/* Renters Insurance Section */}
      <section id="renters" className="py-20 bg-[#FECDD3] scroll-mt-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] shadow-xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-16">
                <img src={pexels_artbovich_6077368} alt="Renters Insurance" className="w-full h-[300px] object-cover rounded-[2rem]" />
              </div>
              <div className="p-10 lg:p-16 flex flex-col justify-center">
                <h2 data-testid="text-renters-title" className="text-[35px] font-bold text-[#1D428A] leading-tight mb-6">
                  {isEn ? "Simple, Affordable Protection for Renters" : "Protección Simple y Asequible para Inquilinos"}
                </h2>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-[#C82333] mt-1 shrink-0" />
                    <span className="text-gray-700">{isEn ? "Covers personal belongings" : "Cubre pertenencias personales"}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-[#C82333] mt-1 shrink-0" />
                    <span className="text-gray-700">{isEn ? "Liability monthly premiums" : "Primas mensuales de responsabilidad"}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-[#C82333] mt-1 shrink-0" />
                    <span className="text-gray-700">{isEn ? "Easy to bundle with auto insurance" : "Fácil de agrupar con seguro de auto"}</span>
                  </li>
                </ul>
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
