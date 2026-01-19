import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Contact() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section id="contact" className="relative">
      {/* Navy Blue Header with City Skyline */}
      <div className="bg-[#1D428A] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="text-contact-title"
            className="text-4xl md:text-5xl font-bold text-white mb-3"
          >
            {isEn ? "Contact Us Today" : "Contáctenos Hoy"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            data-testid="text-contact-spanish"
            className="text-xl font-semibold text-[#C82333]"
          >
            {isEn ? "Se Habla Español!" : "¡Se Habla Español!"}
          </motion.p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="bg-[#E8EDF3] py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Column 1: Get in Touch Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 lg:row-span-2"
            >
              <h3 data-testid="text-form-title" className="text-lg font-bold text-[#1D428A] uppercase tracking-wide mb-6">
                {isEn ? "Get in Touch" : "Contáctenos"}
              </h3>
              
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input 
                    data-testid="input-first-name"
                    placeholder={isEn ? "First Name" : "Nombre"}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-lg"
                  />
                  <Input 
                    data-testid="input-last-name"
                    placeholder={isEn ? "Last Name" : "Apellido"}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-lg"
                  />
                </div>
                
                <Input 
                  data-testid="input-email"
                  type="email"
                  placeholder={isEn ? "Email Address" : "Correo Electrónico"}
                  className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-lg"
                />
                
                <Textarea 
                  data-testid="input-message"
                  placeholder={isEn ? "Your Message" : "Su Mensaje"}
                  className="min-h-[150px] bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-lg resize-none"
                />
                
                <Button 
                  data-testid="button-send-message"
                  type="submit"
                  className="w-full h-12 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-lg transition-all hover:scale-[1.02]"
                >
                  {isEn ? "SEND MESSAGE" : "ENVIAR MENSAJE"}
                </Button>
              </form>
            </motion.div>

            {/* Column 2: Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <h3 data-testid="text-info-title" className="text-lg font-bold text-[#1D428A] uppercase tracking-wide mb-6">
                {isEn ? "Contact Information" : "Información de Contacto"}
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#1D428A]" />
                  </div>
                  <div>
                    <p data-testid="text-phone-number" className="font-semibold text-[#1D428A]">(213) 386-6560</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1D428A]" />
                  </div>
                  <div>
                    <p data-testid="text-address" className="font-semibold text-[#1D428A]">1425 N McAan Blvd, Elgin, IL</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#1D428A]" />
                  </div>
                  <div>
                    <p data-testid="text-email" className="font-semibold text-[#1D428A]">office@steponetrans.com</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Column 3: Business Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <h3 data-testid="text-hours-title" className="text-lg font-bold text-[#1D428A] uppercase tracking-wide mb-6">
                {isEn ? "Business Hours" : "Horario de Atención"}
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#1D428A]" />
                    <span className="text-gray-700">{isEn ? "Monday - Friday" : "Lunes - Viernes"}</span>
                  </div>
                  <span className="font-semibold text-[#1D428A]">9:00 am - 8:00 pm</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#1D428A]" />
                    <span className="text-gray-700">{isEn ? "Saturday" : "Sábado"}</span>
                  </div>
                  <span className="font-semibold text-[#1D428A]">9:00 am - 6:00 pm</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#1D428A]" />
                    <span className="text-gray-700">{isEn ? "Sunday" : "Domingo"}</span>
                  </div>
                  <span className="font-semibold text-[#C82333]">{isEn ? "Closed" : "Cerrado"}</span>
                </div>
              </div>
            </motion.div>

            {/* Map - Spans 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <iframe
                data-testid="map-dallas"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107292.05943825945!2d-96.89626490000001!3d32.7766642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9938dbfdf2b3%3A0x66184293f7737e41!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1709238473849!5m2!1sen!2sus"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
