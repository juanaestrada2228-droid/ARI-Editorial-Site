import { useState } from "react";
import { ArrowRight, Headphones, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Link } from "wouter";
import { AppointmentModal } from "@/components/AppointmentModal";
import heroBg from "@assets/pexels-savya-kapudasi-3245617-31338555_1768875824432.jpg";

export function Hero() {
  const { t, language } = useLanguage();
  const isEn = language === "en";
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-20 bg-gradient-to-br from-[#1D428A] via-[#1D428A] to-[#0f2850]">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#C82333]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div data-testid="text-hero-badge" className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-8 border border-white/10">
              <Shield className="w-4 h-4 text-[#C82333]" />
              {t("hero_badge")}
            </div>
            
            <h1 data-testid="text-hero-title" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
              {t("hero_title_1")} <br />
              <span className="text-white/90">{t("hero_title_2")}</span>
            </h1>
            
            <p data-testid="text-hero-subtitle" className="text-lg md:text-xl text-white/70 mb-10 max-w-lg font-light leading-relaxed">
              {t("hero_subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                data-testid="button-hero-cta" 
                onClick={() => setIsModalOpen(true)}
                className="h-14 px-8 rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-[#C82333]/30"
              >
                {t("hero_get_started")} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link href="/services">
                <Button data-testid="button-view-plans" variant="outline" className="h-14 px-8 rounded-full bg-transparent border-2 border-white/30 text-white text-lg font-semibold hover:bg-white/10 transition-all w-full">
                  {isEn ? "View Plans" : "Ver Planes"}
                </Button>
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              <div data-testid="stat-years">
                <div className="text-3xl font-bold text-white">25+</div>
                <div className="text-sm text-white/60">{isEn ? "Years Experience" : "Años de Experiencia"}</div>
              </div>
              <div data-testid="stat-customers">
                <div className="text-3xl font-bold text-white">10k+</div>
                <div className="text-sm text-white/60">{isEn ? "Happy Customers" : "Clientes Felices"}</div>
              </div>
              <div data-testid="stat-rating">
                <div className="text-3xl font-bold text-white">4.9</div>
                <div className="text-sm text-white/60">{isEn ? "Star Rating" : "Calificación"}</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            {/* Main Image Card */}
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
              <img 
                src={heroBg} 
                alt="Dallas Texas Downtown Skyline" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Safe Customers Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/50"
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-[#C82333] flex items-center justify-center text-white text-sm font-bold border-2 border-white">J</div>
                  <div className="w-10 h-10 rounded-full bg-[#1D428A] flex items-center justify-center text-white text-sm font-bold border-2 border-white">M</div>
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold border-2 border-white">S</div>
                </div>
                <div>
                  <div className="font-bold text-[#1D428A] text-lg">10k+</div>
                  <div className="text-sm text-gray-500">{isEn ? "Safe Customers" : "Clientes Seguros"}</div>
                </div>
              </div>
            </motion.div>

            {/* Talk to Agent CTA */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50"
            >
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-3 hover:scale-105 transition-transform"
              >
                <div className="w-12 h-12 rounded-full bg-[#C82333] flex items-center justify-center">
                  <Headphones className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-[#1D428A] text-sm">{isEn ? "Talk to an Agent" : "Habla con un Agente"}</div>
                  <div className="text-xs text-gray-500">{isEn ? "Today" : "Hoy"}</div>
                </div>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
