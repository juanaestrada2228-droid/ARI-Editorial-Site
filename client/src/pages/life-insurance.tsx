import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AppointmentModal } from "@/components/AppointmentModal";
import { FileCheck, Shield, TrendingUp, Heart, Landmark, CheckCircle2 } from "lucide-react";

export default function LifeInsurance() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="relative min-h-[55vh] md:min-h-[65vh] md:min-h-[500px] overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-bottom md:bg-[center_10%]" />
        <div className="absolute inset-0 bg-[#1D428A]/80" />
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 text-center pt-44 md:pt-32 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 data-testid="text-life-hero-title" className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn ? "Life Insurance." : "Seguro de Vida."}
            </h1>
            <p className="text-base sm:text-2xl text-white/90 mb-6 sm:mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn ? "Protection Made Simple." : "Protecci\u00F3n Simplificada."}
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              data-testid="button-life-hero-appointment"
              className="h-14 px-8 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg transition-transform hover:scale-105"
            >
              {isEn ? "Get a Free Quote" : "Obtener Cotización Gratis"}
            </Button>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#1D428A] text-center mb-16"
          >
            {isEn ? "Protection for Every Stage of Life" : "Protecci\u00F3n para Cada Etapa de la Vida"}
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              data-testid="card-life-term"
              className="rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col"
              style={{ boxShadow: "0 10px 20px -3px rgba(29,66,138,0.25), 0 30px 60px -12px rgba(29,66,138,0.2), 0 0 0 1px rgba(29,66,138,0.08)" }}
            >
              <div className="bg-[#0F2A5C] py-4 px-8 flex items-center gap-3 justify-center">
                <FileCheck className="w-5 h-5 text-white" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                  {isEn ? "Term Life Insurance" : "Seguro de Vida Temporal"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              <div className="p-8 flex-1 flex flex-col justify-between bg-[#dcdee3]">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {isEn
                    ? "Affordable protection for a specific period. Ideal for income replacement and family protection."
                    : "Protecci\u00F3n asequible por un per\u00EDodo espec\u00EDfico. Ideal para reemplazo de ingresos y protecci\u00F3n familiar."}
                </p>
                <ul className="space-y-3 mb-6">
                  {(isEn
                    ? ["Ideal for income replacement", "Flexible term lengths", "Affordable premiums"]
                    : ["Ideal para reemplazo de ingresos", "Plazos flexibles", "Primas accesibles"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  data-testid="button-term-cta"
                  className="w-full h-12 bg-[#C82333] hover:bg-[#a91d2a] text-white font-semibold rounded-full"
                >
                  {isEn ? "Learn More" : "Saber M\u00E1s"}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              data-testid="card-life-whole"
              className="rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col"
              style={{ boxShadow: "0 10px 20px -3px rgba(29,66,138,0.25), 0 30px 60px -12px rgba(29,66,138,0.2), 0 0 0 1px rgba(29,66,138,0.08)" }}
            >
              <div className="bg-[#0F2A5C] py-4 px-8 flex items-center gap-3 justify-center">
                <Shield className="w-5 h-5 text-white" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                  {isEn ? "Whole Life Insurance" : "Seguro de Vida Entera"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              <div className="p-8 flex-1 flex flex-col justify-between bg-[#dcdee3]">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {isEn
                    ? "Lifetime protection with guaranteed benefits. Coverage that never expires and builds cash value."
                    : "Protecci\u00F3n de por vida con beneficios garantizados. Cobertura que nunca expira y acumula valor en efectivo."}
                </p>
                <ul className="space-y-3 mb-6">
                  {(isEn
                    ? ["Coverage that never expires", "Fixed premium rates", "Builds guaranteed cash value"]
                    : ["Cobertura que nunca expira", "Primas fijas", "Acumula valor en efectivo garantizado"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  data-testid="button-whole-cta"
                  className="w-full h-12 bg-[#C82333] hover:bg-[#a91d2a] text-white font-semibold rounded-full"
                >
                  {isEn ? "Learn More" : "Saber M\u00E1s"}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              data-testid="card-life-iul"
              className="rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col"
              style={{ boxShadow: "0 10px 20px -3px rgba(29,66,138,0.25), 0 30px 60px -12px rgba(29,66,138,0.2), 0 0 0 1px rgba(29,66,138,0.08)" }}
            >
              <div className="bg-[#0F2A5C] py-4 px-8 flex items-center gap-3 justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                  {isEn ? "Indexed Universal Life (IUL)" : "Vida Universal Indexada (IUL)"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              <div className="p-8 flex-1 flex flex-col justify-between bg-[#dcdee3]">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {isEn
                    ? "Flexible coverage with growth potential. Cash value linked to market indexes with downside protection."
                    : "Cobertura flexible con potencial de crecimiento. Valor en efectivo vinculado a \u00EDndices de mercado con protecci\u00F3n contra p\u00E9rdidas."}
                </p>
                <ul className="space-y-3 mb-6">
                  {(isEn
                    ? ["Flexible coverage", "Cash value linked to market", "Adjustable premiums"]
                    : ["Cobertura flexible", "Valor vinculado al mercado", "Primas ajustables"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  data-testid="button-iul-cta"
                  className="w-full h-12 bg-[#C82333] hover:bg-[#a91d2a] text-white font-semibold rounded-full"
                >
                  {isEn ? "Learn More" : "Saber M\u00E1s"}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              data-testid="card-life-final"
              className="rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col"
              style={{ boxShadow: "0 10px 20px -3px rgba(29,66,138,0.25), 0 30px 60px -12px rgba(29,66,138,0.2), 0 0 0 1px rgba(29,66,138,0.08)" }}
            >
              <div className="bg-[#0F2A5C] py-4 px-8 flex items-center gap-3 justify-center">
                <Heart className="w-5 h-5 text-white" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                  {isEn ? "Final Expense Insurance" : "Seguro de Gastos Finales"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              <div className="p-8 flex-1 flex flex-col justify-between bg-[#dcdee3]">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {isEn
                    ? "Simple coverage designed to ease the burden on your family. Covers funeral and end-of-life expenses."
                    : "Cobertura simple dise\u00F1ada para aliviar la carga de su familia. Cubre gastos funerarios y de fin de vida."}
                </p>
                <ul className="space-y-3 mb-6">
                  {(isEn
                    ? ["Cover burial & medical bills", "Guaranteed acceptance", "No medical exam required"]
                    : ["Cubre gastos funerarios", "Aceptaci\u00F3n garantizada", "Sin examen m\u00E9dico"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  data-testid="button-final-cta"
                  className="w-full h-12 bg-[#C82333] hover:bg-[#a91d2a] text-white font-semibold rounded-full"
                >
                  {isEn ? "Learn More" : "Saber M\u00E1s"}
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="card-life-annuities"
            className="mt-8 rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col"
            style={{ boxShadow: "0 10px 20px -3px rgba(29,66,138,0.25), 0 30px 60px -12px rgba(29,66,138,0.2), 0 0 0 1px rgba(29,66,138,0.08)" }}
          >
            <div className="bg-[#0F2A5C] py-4 px-8 flex items-center gap-3 justify-center">
              <Landmark className="w-5 h-5 text-white" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                {isEn ? "Annuities" : "Anualidades"}
              </h3>
            </div>
            <div className="h-1 bg-[#C82333]/60" />
            <div className="p-10 md:p-12 bg-[#dcdee3]">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {isEn
                    ? "If you\u2019re looking for principal protection and growth without market stress, annuities may be the right solution. Jorge specializes in helping clients build secure and predictable financial futures."
                    : "Si busca protecci\u00F3n del capital y crecimiento sin el estr\u00E9s del mercado, las anualidades pueden ser la soluci\u00F3n adecuada. Jorge se especializa en ayudar a los clientes a construir futuros financieros seguros y predecibles."}
                </p>
                <ul className="flex flex-wrap justify-center gap-6 mb-8">
                  {(isEn
                    ? ["Principal protection", "Growth without market stress", "Secure financial future", "Predictable income"]
                    : ["Protecci\u00F3n del capital", "Crecimiento sin estr\u00E9s", "Futuro financiero seguro", "Ingresos predecibles"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#C82333] shrink-0" />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  data-testid="button-annuities-cta"
                  className="h-14 px-10 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg transition-transform hover:scale-105"
                >
                  {isEn ? "Talk to Jorge Today" : "Hable con Jorge Hoy"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
